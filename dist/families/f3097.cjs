const {createElement}=require("react");
const {LinearPeopleUserPlus}=require("../icons/LinearPeopleUserPlus.cjs");
const styles={linear:LinearPeopleUserPlus};
function UserPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserPlus=UserPlus;
