import {createElement} from "react";
import {LinearEditingPlusLarge} from "../icons/LinearEditingPlusLarge.js";
const styles={linear:LinearEditingPlusLarge};
function PlusLarge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PlusLarge};
