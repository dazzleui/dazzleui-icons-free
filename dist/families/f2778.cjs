const {createElement}=require("react");
const {LinearFilmVideoMusic}=require("../icons/LinearFilmVideoMusic.cjs");
const styles={linear:LinearFilmVideoMusic};
function Music({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Music=Music;
