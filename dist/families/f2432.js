import {createElement} from "react";
import {LinearEcommerceStar} from "../icons/LinearEcommerceStar.js";
const styles={linear:LinearEcommerceStar};
function Star({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Star};
