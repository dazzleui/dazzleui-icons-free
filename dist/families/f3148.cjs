const {createElement}=require("react");
const {LinearSecurityLockSlash}=require("../icons/LinearSecurityLockSlash.cjs");
const styles={linear:LinearSecurityLockSlash};
function LockSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LockSlash=LockSlash;
