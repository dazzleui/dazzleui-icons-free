const {createElement}=require("react");
const {LinearTextFormattingAlignCenter}=require("../icons/LinearTextFormattingAlignCenter.cjs");
const styles={linear:LinearTextFormattingAlignCenter};
function AlignCenter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignCenter=AlignCenter;
