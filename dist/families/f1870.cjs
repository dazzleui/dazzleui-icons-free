const {createElement}=require("react");
const {LinearArrowsRefreshCcwAlt1}=require("../icons/LinearArrowsRefreshCcwAlt1.cjs");
const styles={linear:LinearArrowsRefreshCcwAlt1};
function RefreshCcwAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCcwAlt1=RefreshCcwAlt1;
