import {createElement} from "react";
import {LinearSpinnersArrowSpin} from "../icons/LinearSpinnersArrowSpin.js";
const styles={linear:LinearSpinnersArrowSpin};
function ArrowSpin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSpin};
