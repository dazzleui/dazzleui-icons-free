const {createElement}=require("react");
const {LinearArrowsArrowDownShortWide}=require("../icons/LinearArrowsArrowDownShortWide.cjs");
const styles={linear:LinearArrowsArrowDownShortWide};
function ArrowDownShortWide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownShortWide=ArrowDownShortWide;
