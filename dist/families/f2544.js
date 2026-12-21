import {createElement} from "react";
import {LinearEditingXmarkLarge} from "../icons/LinearEditingXmarkLarge.js";
const styles={linear:LinearEditingXmarkLarge};
function XmarkLarge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {XmarkLarge};
