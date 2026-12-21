import {createElement} from "react";
import {LinearEditingWandMagic} from "../icons/LinearEditingWandMagic.js";
const styles={linear:LinearEditingWandMagic};
function WandMagic({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WandMagic};
