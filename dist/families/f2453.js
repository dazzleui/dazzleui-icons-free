import {createElement} from "react";
import {LinearEditingDistributeSpacingVertical} from "../icons/LinearEditingDistributeSpacingVertical.js";
const styles={linear:LinearEditingDistributeSpacingVertical};
function DistributeSpacingVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DistributeSpacingVertical};
