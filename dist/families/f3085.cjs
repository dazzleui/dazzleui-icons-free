const {createElement}=require("react");
const {LinearPeopleUserCheck}=require("../icons/LinearPeopleUserCheck.cjs");
const styles={linear:LinearPeopleUserCheck};
function UserCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserCheck=UserCheck;
