import {createElement} from "react";
import {LinearDevicesHeadphonesAlt2} from "../icons/LinearDevicesHeadphonesAlt2.js";
const styles={linear:LinearDevicesHeadphonesAlt2};
function HeadphonesAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HeadphonesAlt2};
