import {createElement} from "react";
import {LinearEditingDistributeSpacingHorizontalAlt} from "../icons/LinearEditingDistributeSpacingHorizontalAlt.js";
const styles={linear:LinearEditingDistributeSpacingHorizontalAlt};
function DistributeSpacingHorizontalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DistributeSpacingHorizontalAlt};
