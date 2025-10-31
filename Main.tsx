import { DeckMapReady } from './DeckMapReady/ui';
import { MapTableGraphSplitter } from '@app/entities/danger-table-splitter/ui';
import { MenuHighLine } from '@app/entities/menu-high-line/ui';
import { Header } from '@local/ui';
import { Consts } from '@utils';
import { ConfigProvider } from 'antd';
import 'maplibre-gl/dist/maplibre-gl.css';
import styles from './Main.module.scss';

const Main = () => {
  return (
    <>
      <Header
        className={styles.header}
        leftContent={<div>{Consts.version}</div>}
        rightContent={<MenuHighLine />}
      ></Header>
      <DeckMapReady>
        <div className={styles.layout}>
          <ConfigProvider theme={{ hashed: false }}>
            <MapTableGraphSplitter />
          </ConfigProvider>
        </div>
      </DeckMapReady>
    </>
  );
};

export default Main;
