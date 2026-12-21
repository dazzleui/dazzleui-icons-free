import {createElement} from "react";
import {LinearRestaurantForkKnife} from "../icons/LinearRestaurantForkKnife.js";
const styles={linear:LinearRestaurantForkKnife};
function ForkKnife({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ForkKnife};
