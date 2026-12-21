import {createElement} from "react";
import {LinearEditingDistributeSpacingVerticalAlt} from "../icons/LinearEditingDistributeSpacingVerticalAlt.js";
const styles={linear:LinearEditingDistributeSpacingVerticalAlt};
function DistributeSpacingVerticalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DistributeSpacingVerticalAlt};
