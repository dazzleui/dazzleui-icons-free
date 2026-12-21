import {createElement} from "react";
import {LinearDevicesWatchAlt1} from "../icons/LinearDevicesWatchAlt1.js";
const styles={linear:LinearDevicesWatchAlt1};
function WatchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WatchAlt1};
