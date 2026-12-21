import {createElement} from "react";
import {LinearEditingDotsHorizontal} from "../icons/LinearEditingDotsHorizontal.js";
const styles={linear:LinearEditingDotsHorizontal};
function DotsHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DotsHorizontal};
