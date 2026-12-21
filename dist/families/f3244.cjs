const {createElement}=require("react");
const {LinearTextFormattingBold}=require("../icons/LinearTextFormattingBold.cjs");
const styles={linear:LinearTextFormattingBold};
function Bold({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Bold=Bold;
