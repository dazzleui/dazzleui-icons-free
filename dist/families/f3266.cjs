const {createElement}=require("react");
const {LinearTextFormattingFilterList}=require("../icons/LinearTextFormattingFilterList.cjs");
const styles={linear:LinearTextFormattingFilterList};
function FilterList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilterList=FilterList;
