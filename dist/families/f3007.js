import {createElement} from "react";
import {LinearMoneyCediSign} from "../icons/LinearMoneyCediSign.js";
const styles={linear:LinearMoneyCediSign};
function CediSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CediSign};
