import {createElement} from "react";
import {LinearDevicesWatchAlt2} from "../icons/LinearDevicesWatchAlt2.js";
const styles={linear:LinearDevicesWatchAlt2};
function WatchAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WatchAlt2};
