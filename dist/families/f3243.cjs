const {createElement}=require("react");
const {LinearTextFormattingAlignRight}=require("../icons/LinearTextFormattingAlignRight.cjs");
const styles={linear:LinearTextFormattingAlignRight};
function AlignRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignRight=AlignRight;
