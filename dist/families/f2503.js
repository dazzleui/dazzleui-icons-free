import {createElement} from "react";
import {LinearEditingPenSlash} from "../icons/LinearEditingPenSlash.js";
const styles={linear:LinearEditingPenSlash};
function PenSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenSlash};
