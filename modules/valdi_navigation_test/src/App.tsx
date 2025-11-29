import { StatefulComponent } from "valdi_core/src/Component";
import { getDaemonClientManager } from "valdi_core/src/debugging/DaemonClientManagerResolver";
import { IDaemonClientManagerListener } from "valdi_core/src/debugging/DaemonClientManager";
import { NavigationRoot } from "valdi_navigation/src/NavigationRoot";
import { NavigationController } from "valdi_navigation/src/NavigationController";
import { $slot } from "valdi_core/src/CompilerIntrinsics";
import { HomeScreen } from "./screens/HomeScreen";

/**
 * @ViewModel
 * @ExportModel
 */
export interface AppViewModel {}

/**
 * @Context
 * @ExportModel
 */
export interface AppComponentContext {}

interface State {
  hotReloaderConnected: boolean;
}

/**
 * @Component
 * @ExportModel
 */
export class App
  extends StatefulComponent<AppViewModel, AppComponentContext>
  implements IDaemonClientManagerListener
{
  state: State = { hotReloaderConnected: false };
  private navigationController?: NavigationController;

  onCreate(): void {
    console.log("On App create!");
    getDaemonClientManager().addListener(this);
  }

  onDestroy(): void {
    console.log("On App destroy!");
    getDaemonClientManager().removeListener(this);
  }

  onAvailabilityChanged(available: boolean): void {
    this.setState({ hotReloaderConnected: available });
  }

  onRender(): void {
    console.log("On App render!");
    <NavigationRoot>
      {$slot((navigationController: NavigationController) => {
        this.navigationController = navigationController;
        <HomeScreen
          hotReloaderConnected={this.state.hotReloaderConnected}
          navigationController={navigationController}
        />;
      })}
    </NavigationRoot>;
  }
}
