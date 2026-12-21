import {createElement} from "react";
import {LinearArrowsArrowSquareRight} from "../icons/LinearArrowsArrowSquareRight.js";
const styles={linear:LinearArrowsArrowSquareRight};
function ArrowSquareRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSquareRight};
