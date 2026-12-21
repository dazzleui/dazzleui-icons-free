import {createElement} from "react";
import {LinearDevicesServer} from "../icons/LinearDevicesServer.js";
const styles={linear:LinearDevicesServer};
function Server({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Server};
