import {createElement} from "react";
import {LinearSpinnersSlash} from "../icons/LinearSpinnersSlash.js";
const styles={linear:LinearSpinnersSlash};
function Slash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Slash};
