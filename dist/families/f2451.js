import {createElement} from "react";
import {LinearEditingDistributeSpacingHorizontal} from "../icons/LinearEditingDistributeSpacingHorizontal.js";
const styles={linear:LinearEditingDistributeSpacingHorizontal};
function DistributeSpacingHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DistributeSpacingHorizontal};
