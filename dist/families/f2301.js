import {createElement} from "react";
import {LinearDevicesDesktopComputer} from "../icons/LinearDevicesDesktopComputer.js";
const styles={linear:LinearDevicesDesktopComputer};
function DesktopComputer({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DesktopComputer};
