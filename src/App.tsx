import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonRouterOutlet,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { createAnimation } from '@ionic/react';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

setupIonicReact();

// Simple route transition for entering/leaving pages
const routerAnimation = (baseEl: HTMLElement, opts?: { direction?: 'forward' | 'back' }) => {
  const isForward = opts?.direction !== 'back';
  const enteringEl = baseEl.querySelector(':scope ion-router-outlet ion-page-invisible, :scope ion-nav ion-page-invisible') as HTMLElement | null
    || baseEl.querySelector(':scope ion-router-outlet .ion-page:not(.ion-page-hidden):last-child') as HTMLElement | null;
  const leavingEl = baseEl.querySelector(':scope ion-router-outlet .ion-page:not(.ion-page-hidden):nth-last-child(2)') as HTMLElement | null;

  const enterAnim = createAnimation()
    .addElement(enteringEl || baseEl)
    .duration(280)
    .easing('ease-out')
    .fromTo('opacity', '0', '1')
    .fromTo('transform', isForward ? 'translateX(10px)' : 'translateX(-10px)', 'translateX(0)');

  const leaveAnim = createAnimation()
    .addElement(leavingEl || baseEl)
    .duration(200)
    .easing('ease-in')
    .fromTo('opacity', '1', '0.9')
    .fromTo('transform', 'translateX(0)', isForward ? 'translateX(-6px)' : 'translateX(6px)');

  return createAnimation().addAnimation([enterAnim, leaveAnim]);
};

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
        <IonRouterOutlet animation={routerAnimation}>
          <Route exact path="/" render={() => <Redirect to="/home" />} />
          <Route exact path="/home" component={Home} />
          <Route path="/product-detail" component={ProductDetail} />
          <Route exact path="/cart" component={Cart} />
        </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
