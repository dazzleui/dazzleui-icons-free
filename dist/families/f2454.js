import {createElement} from "react";
import {LinearEditingDotsHorizontalAlt} from "../icons/LinearEditingDotsHorizontalAlt.js";
const styles={linear:LinearEditingDotsHorizontalAlt};
function DotsHorizontalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DotsHorizontalAlt};
