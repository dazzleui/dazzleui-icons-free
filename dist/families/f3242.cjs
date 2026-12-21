const {createElement}=require("react");
const {LinearTextFormattingAlignRightJustify}=require("../icons/LinearTextFormattingAlignRightJustify.cjs");
const styles={linear:LinearTextFormattingAlignRightJustify};
function AlignRightJustify({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignRightJustify=AlignRightJustify;
