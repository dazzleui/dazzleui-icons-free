const {createElement}=require("react");
const {LinearSecurityUnlock}=require("../icons/LinearSecurityUnlock.cjs");
const styles={linear:LinearSecurityUnlock};
function Unlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Unlock=Unlock;
