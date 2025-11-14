<?php
error_reporting(E_ALL);
ini_set('display_errors', '1');

require 'PHPMailer/Exception.php';
require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';
require_once 'AmoCRMAuth.php';

header('Content-Type: application/json');
$_POST = json_decode(file_get_contents('php://input'), true);

// Обрабатываем данные с формы
$nameForm = $_POST['form_name'];
$name = $_POST['user_name'];
$email = $_POST['user_email'];
$phone = $_POST['user_phone'];
$roistatId = $_POST['roistat'];

$adminEmail = "info@lazovskiy.ru";
$userEmail = $email;

$subjectForAdmin = "Новая заявка с формы $nameForm от $name";

$contentForAdmin = "Имя пользователя: $name\n";
$contentForAdmin .= "Email пользователя: $email\n";
$contentForAdmin .= "Телефон пользователя: $phone\n";

// Запись логов
function logMailResult($message)
{
  $logMessage = date('Y-m-d H:i:s') . ' - ' . $message . "\n";
  file_put_contents($_SERVER['DOCUMENT_ROOT'] . '/mail.log', $logMessage, FILE_APPEND);
}

function getRandomManager($arManagers)
{
  $randomKey = array_rand($arManagers);
  return $arManagers[$randomKey];
}

// Отправляем заявку в AmoCrm
$client_id = '6c9f7a4f-0c7e-4d2a-8143-9fc910d5dfdc';
$client_secret = 'aLAxtL5JPNeMD9HpycGCAdktBNA7mXZSMtzWEZyBDyx4YZEz21FBxNmFKTbMg6QL';
$redirect_uri = 'https://moe-prostranstvo.ru/api/sendFormMail.php';
$tokensFile = 'tokens.json';

$auth = new AmoCRMAuth($client_id, $client_secret, $redirect_uri, $tokensFile);

$arManagers = array(3383071, 3569857, 5889088, 8004619);
$selectedManager = getRandomManager($arManagers);

$leadData = [
  [
    'name' => "Заявка Мое Пространство | $nameForm от $name / $email " . date('m-d H:i:s'),
    'status_id' => 63550866,
    'pipeline_id' => 4977100,
    'created_by' => $selectedManager,
    'responsible_user_id' => $selectedManager,
    "_embedded" => [
      "tags" => [
        [
          "name" => "Мое пространство | $nameForm"
        ]
      ],
      "contacts" => [
        [
          "first_name" => $name,
          "created_at" => time(),
          "responsible_user_id" => $selectedManager,
          "updated_by" => 0,
          "custom_fields_values" => [
            [
              "field_id" => 17525, // ID поля телефона
              "values" => [
                [
                  "value" => $phone,
                  "enum_id" => 25731 // ID типа телефона, например MOB
                ]
              ]
            ],
            [
              "field_id" => 17527, // ID поля email
              "values" => [
                [
                  "value" => $email,
                  "enum_id" => 25739 // ID типа email, например WORK
                ]
              ]
            ]
          ],
        ]
      ]
    ],
  ]
];

$LeadCreated = $auth->createLead($leadData);

echo $LeadCreated;
