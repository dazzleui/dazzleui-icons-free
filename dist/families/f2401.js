import {createElement} from "react";
import {LinearDevicesWatch} from "../icons/LinearDevicesWatch.js";
const styles={linear:LinearDevicesWatch};
function Watch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Watch};
