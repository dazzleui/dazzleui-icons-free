const {createElement}=require("react");
const {LinearTextFormattingAlignLeft}=require("../icons/LinearTextFormattingAlignLeft.cjs");
const styles={linear:LinearTextFormattingAlignLeft};
function AlignLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignLeft=AlignLeft;
