const {createElement}=require("react");
const {LinearArrowsArrowUpShortWide}=require("../icons/LinearArrowsArrowUpShortWide.cjs");
const styles={linear:LinearArrowsArrowUpShortWide};
function ArrowUpShortWide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpShortWide=ArrowUpShortWide;
