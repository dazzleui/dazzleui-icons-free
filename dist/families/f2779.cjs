const {createElement}=require("react");
const {LinearFilmVideoPiano}=require("../icons/LinearFilmVideoPiano.cjs");
const styles={linear:LinearFilmVideoPiano};
function Piano({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Piano=Piano;
