const {createElement}=require("react");
const {LinearSecurityUnlockAlt}=require("../icons/LinearSecurityUnlockAlt.cjs");
const styles={linear:LinearSecurityUnlockAlt};
function UnlockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UnlockAlt=UnlockAlt;
