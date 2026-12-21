const {createElement}=require("react");
const {LinearTextFormattingAlignCenterJustify}=require("../icons/LinearTextFormattingAlignCenterJustify.cjs");
const styles={linear:LinearTextFormattingAlignCenterJustify};
function AlignCenterJustify({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignCenterJustify=AlignCenterJustify;
