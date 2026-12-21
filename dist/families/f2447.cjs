const {createElement}=require("react");
const {LinearEditingDash}=require("../icons/LinearEditingDash.cjs");
const styles={linear:LinearEditingDash};
function Dash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Dash=Dash;
