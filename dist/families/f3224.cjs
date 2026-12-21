const {createElement}=require("react");
const {LinearSpinnersCrosshairSimple}=require("../icons/LinearSpinnersCrosshairSimple.cjs");
const styles={linear:LinearSpinnersCrosshairSimple};
function CrosshairSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CrosshairSimple=CrosshairSimple;
