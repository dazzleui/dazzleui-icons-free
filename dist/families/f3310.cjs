const {createElement}=require("react");
const {LinearTextFormattingSortAmountUp}=require("../icons/LinearTextFormattingSortAmountUp.cjs");
const styles={linear:LinearTextFormattingSortAmountUp};
function SortAmountUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SortAmountUp=SortAmountUp;
