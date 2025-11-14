import React from "react";
import Map from "../images/svg/map";
import cx from "classnames";

import * as global from "../styles/global.module.scss";
import * as styles from "./callback.module.scss";

function Callback({ setCallback }) {
  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <h2>Мой дом - мое пространство</h2>
        <h3>Качественная загородная недвижимость теперь доступна каждому</h3>
        <div className={styles.action}>
          <button
            className={cx(global.button, global.white)}
            onClick={setCallback}
          >
            Скачать презентацию
          </button>
        </div>
      </div>
      <div className={styles.background}>
        <Map />
      </div>
    </div>
  );
}

export default Callback;
