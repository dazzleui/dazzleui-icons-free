const {createElement}=require("react");
const {LinearEditingLasso}=require("../icons/LinearEditingLasso.cjs");
const styles={linear:LinearEditingLasso};
function Lasso({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Lasso=Lasso;
