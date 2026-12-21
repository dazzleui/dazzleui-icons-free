import {createElement} from "react";
import {LinearDevicesWatchAlt} from "../icons/LinearDevicesWatchAlt.js";
const styles={linear:LinearDevicesWatchAlt};
function WatchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WatchAlt};
