const {createElement}=require("react");
const {LinearPeopleUser}=require("../icons/LinearPeopleUser.cjs");
const styles={linear:LinearPeopleUser};
function User({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.User=User;
