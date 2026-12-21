import {createElement} from "react";
import {LinearArrowsSwitchHorizontal} from "../icons/LinearArrowsSwitchHorizontal.js";
const styles={linear:LinearArrowsSwitchHorizontal};
function SwitchHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SwitchHorizontal};
