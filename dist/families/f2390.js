import {createElement} from "react";
import {LinearDevicesTabletAlt2} from "../icons/LinearDevicesTabletAlt2.js";
const styles={linear:LinearDevicesTabletAlt2};
function TabletAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TabletAlt2};
