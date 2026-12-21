import {createElement} from "react";
import {LinearMoneyCentSign} from "../icons/LinearMoneyCentSign.js";
const styles={linear:LinearMoneyCentSign};
function CentSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CentSign};
