const {createElement}=require("react");
const {LinearEditingGridSearch}=require("../icons/LinearEditingGridSearch.cjs");
const styles={linear:LinearEditingGridSearch};
function GridSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GridSearch=GridSearch;
