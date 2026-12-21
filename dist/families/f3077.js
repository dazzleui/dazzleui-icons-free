import {createElement} from "react";
import {LinearPeopleSquareUser} from "../icons/LinearPeopleSquareUser.js";
const styles={linear:LinearPeopleSquareUser};
function SquareUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareUser};
