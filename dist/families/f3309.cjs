const {createElement}=require("react");
const {LinearTextFormattingSortAmountDown}=require("../icons/LinearTextFormattingSortAmountDown.cjs");
const styles={linear:LinearTextFormattingSortAmountDown};
function SortAmountDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SortAmountDown=SortAmountDown;
