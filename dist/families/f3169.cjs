const {createElement}=require("react");
const {LinearSecurityUserLock}=require("../icons/LinearSecurityUserLock.cjs");
const styles={linear:LinearSecurityUserLock};
function UserLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserLock=UserLock;
