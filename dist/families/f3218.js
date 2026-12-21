import {createElement} from "react";
import {LinearSpinnersAsterisk} from "../icons/LinearSpinnersAsterisk.js";
const styles={linear:LinearSpinnersAsterisk};
function SpinnersAsterisk({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SpinnersAsterisk};
