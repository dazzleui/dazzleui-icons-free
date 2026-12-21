const {createElement}=require("react");
const {LinearTextFormattingAlignLetterRight}=require("../icons/LinearTextFormattingAlignLetterRight.cjs");
const styles={linear:LinearTextFormattingAlignLetterRight};
function AlignLetterRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignLetterRight=AlignLetterRight;
