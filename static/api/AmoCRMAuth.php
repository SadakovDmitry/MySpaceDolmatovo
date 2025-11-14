<?php
class AmoCRMAuth
{
  private $client_id;
  private $client_secret;
  private $redirect_uri;
  private $tokensFile;
  private $baseAuthUrl;
  private $tokens;
  private $staticToken;


  public function __construct($client_id, $client_secret, $redirect_uri, $tokensFile)
  {
    $this->client_id = $client_id;
    $this->client_secret = $client_secret;
    $this->redirect_uri = $redirect_uri;
    $this->tokensFile = $tokensFile;
    $this->baseAuthUrl = 'https://lazovskiy.amocrm.ru/oauth2/access_token';
    $this->staticToken = "def50200e9b1c84f6611f3a8d8f35d128890cd7f0b87e0ffe3437fd34bd098e36a1f5f15c2ff3db4db973fa9a6aa3da6b3d8f32d24bcdb11dc084c58494860413a0df87d34b1fd0d7980d360e09d45cd90e86ceb6fbb31c29978f8f9098ca59b05d900827d345ab5b097377d9c97e0359be61b272c805f98a22908fbbc0c313316bf6d7ef34ac95a6a5b47a9f44952b3686f927899c7a16ffb3cc941df787338594194b9cfdbee9108eafdb2db8e2b9c728538c4fdf8440041aa83df3ba6042f574571396fbd1bd4f83d5568cbc941dac6a6a148b01cea9f555661cb65d58f123d1e536c3d35f3357b15853b22512e362f10704026fb74490f5213bdb20fd0d3a0b64a4d6fc90c53247feaab9b404ba8db5aafe69df1efaaed30075676e59b8f3549e38774b1f4dc560e414296652088562784040b01d32a0d458d83a04a11b30ee5f3fb2c34105ce61386af12afa6132ea7633e9e59be785832c0ce6e8f6d8290038e7462723b547e8742ecd21eaae30033fd7689a9696906d2f284c831e19b750795d23ffe7cbf56adc88241b77902dd1c974db5e2ff3f0adab48c4c0ed8508ba06cb5cb08ea9b7d57a426b6776b5c13e50f14d065aff43fba316adb3b0e01671c4ea62f165b79eb81432ebb466828fae74d8c2a4ae8b5daee5d9db39e88b95098a77ec85e71c087d6691365da7cec5efc6b474ed9f6210858a677030399e2b6a3db";
    $this->loadTokens();
  }

  private function loadTokens()
  {
    $this->logToFile('loadTokens: начало метода');
    if (file_exists($this->tokensFile)) {
      $this->logToFile('loadTokens: Файл токенов найден');
      $this->tokens = json_decode(file_get_contents($this->tokensFile), true);
      $this->logToFile('loadTokens: Токены загружены: ' . json_encode($this->tokens));

      if (empty($this->tokens['access_token']) || empty($this->tokens['refresh_token'])) {
        $this->logToFile('loadTokens: Найдены пустые токены, используется статический токен');
        $this->tokens['access_token'] = $this->staticToken;
      }
    } else {
      $this->logToFile('loadTokens: Файл токенов не найден, используется статический токен');
      $this->tokens = [
        'access_token' => $this->staticToken,
        'refresh_token' => '',
        'token_expires' => 0,
      ];
    }
    $this->logToFile('loadTokens: конец метода');
  }


  public function getAccessToken()
  {
    if (empty($this->tokens['access_token']) || time() > $this->tokens['token_expires']) {
      $this->logToFile('getAccessToken: Токен истек, пуст или не существует, попытка обновления');
      $this->refreshTokens();
    }
    return $this->tokens['access_token'] ?: $this->staticToken;
  }


  private function refreshTokens()
  {
    $this->logToFile('refreshTokens: начало метода');
    $isRefresh = !empty($this->tokens['refresh_token']);
    $code = $isRefresh ? $this->tokens['refresh_token'] : $this->staticToken;

    $newTokens = $this->getTokens($code, $isRefresh);
    if ($newTokens) {
      $this->tokens = [
        'access_token' => $newTokens['access_token'],
        'refresh_token' => $newTokens['refresh_token'],
        'token_expires' => time() + $newTokens['expires_in']
      ];
      file_put_contents($this->tokensFile, json_encode($this->tokens));
      $this->logToFile('refreshTokens: Токены успешно обновлены');
    } else {
      $this->logToFile('refreshTokens: Не удалось обновить токены');
    }
  }


  private function getTokens($code, $isRefresh = false)
  {

    $this->logToFile("getTokens: Получение токенов, isRefresh = " . ($isRefresh ? "true" : "false"));
    $params = [
      'client_id' => $this->client_id,
      'client_secret' => $this->client_secret,
      'redirect_uri' => $this->redirect_uri,
      'grant_type' => $isRefresh ? 'refresh_token' : 'authorization_code',
    ];
    $params[$isRefresh ? 'refresh_token' : 'code'] = $code;

    // Инициализация сеанса cURL
    $curl = curl_init();
    curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($curl, CURLOPT_USERAGENT, 'amoCRM-oAuth-client/1.0');
    curl_setopt($curl, CURLOPT_URL, $this->baseAuthUrl);
    curl_setopt($curl, CURLOPT_HTTPHEADER, ['Content-Type:application/json']);
    curl_setopt($curl, CURLOPT_HEADER, false);
    curl_setopt($curl, CURLOPT_CUSTOMREQUEST, 'POST');
    curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($params));
    curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, 1);
    curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, 2);
    $out = curl_exec($curl);
    if ($out === false) {
      $this->logToFile('getTokens: Ошибка cURL: ' . curl_error($curl));
    }

    $code = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);

    $this->logToFile("getTokens: HTTP код ответа: " . $code);
    if ($out) {
      $this->logToFile("getTokens: Ответ сервера: " . $out);
    }
    /** Теперь мы можем обработать ответ, полученный от сервера. Это пример. Вы можете обработать данные своим способом. */
    $code = (int)$code;
    $errors = [
      400 => 'Bad request',
      401 => 'Unauthorized',
      403 => 'Forbidden',
      404 => 'Not found',
      500 => 'Internal server error',
      502 => 'Bad gateway',
      503 => 'Service unavailable',
    ];

    try {
      /** Если код ответа не успешный - возвращаем сообщение об ошибке  */
      if ($code < 200 || $code > 204) {
        throw new Exception(isset($errors[$code]) ? $errors[$code] : 'Undefined error', $code);
      }
    } catch (\Exception $e) {
      // die('Ошибка: ' . $e->getMessage() . PHP_EOL . 'Код ошибки: ' . $e->getCode());
    }

    $response = json_decode($out, true);
    if ($response) {
      $this->logToFile('getTokens: Получен ответ от сервера: ' . json_encode($response));
    } else {
      $this->logToFile('getTokens: Ответ от сервера не получен или невалиден');
    }
    return $response;
  }

  public function createLead($leadData)
  {
    $this->logToFile('createLead: начало метода');

    $accessToken = $this->getAccessToken();
    $apiUrl = 'https://lazovskiy.amocrm.ru/api/v4/leads/complex';

    $curl = curl_init($apiUrl);
    curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($curl, CURLOPT_HTTPHEADER, [
      'Authorization: Bearer ' . $accessToken,
      'Content-Type: application/json'
    ]);
    curl_setopt($curl, CURLOPT_POST, true);
    curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($leadData));
    $response = curl_exec($curl);
    $statusCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);

    if ($statusCode == 200) {
      $this->logToFile('createLead: Запрос на создание лида успешно выполнен');
    } else {
      $this->logToFile('createLead: Ошибка при выполнении запроса на создание лида, статус код: ' . $statusCode);
    }
    return $statusCode == 200;
  }

  private function logToFile($message)
  {
    $logFile = 'amocrm_auth.log';
    $currentDateTime = date('Y-m-d H:i:s');
    $logMessage = $currentDateTime . ' - ' . $message . PHP_EOL;
    file_put_contents($logFile, $logMessage, FILE_APPEND);
  }
}
