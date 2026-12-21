import {createElement} from "react";
import {LinearDevicesHeadphonesAlt1} from "../icons/LinearDevicesHeadphonesAlt1.js";
const styles={linear:LinearDevicesHeadphonesAlt1};
function HeadphonesAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HeadphonesAlt1};
